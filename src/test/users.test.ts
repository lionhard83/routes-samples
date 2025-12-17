import request from "supertest";
import { expect } from "chai";
import mongoose from "mongoose";
import { app } from "../app.js";
import { User } from "../schemas/User.js";

describe("Users API (/users)", () => {
  let userId: string;

  before(async () => {
    // await mongoose.connect("mongodb://127.0.0.1:27017/mochatest");
    await User.deleteMany({});

    const user = await User.create({
      name: "Mario",
      surname: "Rossi",
    });

    userId = user._id.toString();
  });

  after(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  /* -------------------------------- GET /users -------------------------------- */

  describe("GET /users", () => {
    it("should return all users (read apikey)", async () => {
      const res = await request(app)
        .get("/users")
        .set("apikey", "pippo")
        .expect(200);

      expect(res.body).to.be.an("array");
      expect(res.body.length).to.be.greaterThan(0);
    });

    it("should filter users using search query", async () => {
      const res = await request(app)
        .get("/users?search=mar")
        .set("apikey", "pippo")
        .expect(200);

      expect(res.body[0].name).to.equal("Mario");
    });

    it("should fail without apikey", async () => {
      await request(app).get("/users").expect(401);
    });
  });

  /* ------------------------------ GET /users/:id ------------------------------ */

  describe("GET /users/:id", () => {
    it("should return user by id (read apikey)", async () => {
      const res = await request(app)
        .get(`/users/${userId}`)
        .set("apikey", "pippo")
        .expect(200);

      expect(res.body).to.have.property("_id", userId);
    });

    it("should return 404 if user not found", async () => {
      await request(app)
        .get("/users/64b000000000000000000000")
        .set("apikey", "pippo")
        .expect(404);
    });
  });

  /* -------------------------------- POST /users -------------------------------- */

  describe("POST /users", () => {
    it("should create a new user (write apikey)", async () => {
      const res = await request(app)
        .post("/users")
        .set("apikey", "caio")
        .send({
          name: "Luigi",
          surname: "Verdi",
        })
        .expect(201);

      expect(res.body.message).to.equal("user added");
    });

    it("should fail with read-only apikey", async () => {
      await request(app)
        .post("/users")
        .set("apikey", "pippo")
        .send({
          name: "Anna",
          surname: "Neri",
        })
        .expect(403);
    });

    it("should fail if name or surname is missing", async () => {
      await request(app)
        .post("/users")
        .set("apikey", "caio")
        .send({ name: "Luigi" })
        .expect(500); // next(new Error(...))
    });
  });

  /* ------------------------------- PUT /users/:id ------------------------------- */

  describe("PUT /users/:id", () => {
    it("should update user (write apikey)", async () => {
      const res = await request(app)
        .put(`/users/${userId}`)
        .set("apikey", "caio")
        .send({
          name: "Mario",
          surname: "Bianchi",
        })
        .expect(200);

      expect(res.body.user.surname).to.equal("Bianchi");
    });

    it("should fail validation with invalid name", async () => {
      await request(app)
        .put(`/users/${userId}`)
        .set("apikey", "caio")
        .send({
          name: "!",
          surname: "Bianchi",
        })
        .expect(400);
    });

    it("should fail with read-only apikey", async () => {
      await request(app)
        .put(`/users/${userId}`)
        .set("apikey", "pippo")
        .send({
          name: "Test",
          surname: "Test",
        })
        .expect(403);
    });

    it("should return 404 if user not found", async () => {
      await request(app)
        .put("/users/64b000000000000000000000")
        .set("apikey", "caio")
        .send({
          name: "Test",
          surname: "Test",
        })
        .expect(404);
    });
  });

  /* ----------------------------- DELETE /users/:id ----------------------------- */

  describe("DELETE /users/:id", () => {
    it("should delete user (write apikey)", async () => {
      await request(app)
        .delete(`/users/${userId}`)
        .set("apikey", "caio")
        .expect(200);
    });

    it("should fail with read-only apikey", async () => {
      await request(app)
        .delete(`/users/${userId}`)
        .set("apikey", "pippo")
        .expect(403);
    });

    it("should return 404 if user not found", async () => {
      await request(app)
        .delete(`/users/${userId}`)
        .set("apikey", "caio")
        .expect(404);
    });
  });
});
