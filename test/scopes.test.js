import test from "node:test";
import assert from "node:assert/strict";
import { IDCHOICE_FIELDS } from "../src/worker.js";

test("requests exactly the approved five IDCHOICE scopes", () => {
  const expected = [
    { category_key: "contact", field_key: "email" },
    { category_key: "contact", field_key: "phone" },
    { category_key: "contact", field_key: "current_address" },
    { category_key: "contact", field_key: "province" },
    { category_key: "contact", field_key: "district" },
    { category_key: "contact", field_key: "subdistrict" },
    { category_key: "contact", field_key: "postal_code" },
    { category_key: "contact", field_key: "country" },
    { category_key: "education", field_key: "previous_education" },
    { category_key: "education", field_key: "training_courses" },
    { category_key: "financial", field_key: "monthly_income" },
    { category_key: "financial", field_key: "additional_income" }
  ];

  assert.deepEqual(IDCHOICE_FIELDS, expected);
  assert.equal(IDCHOICE_FIELDS.length, 12);
});

test("does not request account credentials, health records, or unrelated fields", () => {
  const blocked = new Set(["password", "login_email", "mfa_setting", "blood_type", "national_id_document"]);
  assert.equal(IDCHOICE_FIELDS.some((field) => blocked.has(field.field_key)), false);
});
