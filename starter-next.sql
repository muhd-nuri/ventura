/*
 Navicat Premium Dump SQL

 Source Server         : Local
 Source Server Type    : PostgreSQL
 Source Server Version : 150013 (150013)
 Source Host           : localhost:5432
 Source Catalog        : starter_next
 Source Schema         : public

 Target Server Type    : PostgreSQL
 Target Server Version : 150013 (150013)
 File Encoding         : 65001

 Date: 17/06/2025 12:39:02
*/


-- ----------------------------
-- Sequence structure for permissions_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."permissions_id_seq";
CREATE SEQUENCE "public"."permissions_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Table structure for account
-- ----------------------------
DROP TABLE IF EXISTS "public"."account";
CREATE TABLE "public"."account" (
  "id" text COLLATE "pg_catalog"."default" NOT NULL,
  "accountId" text COLLATE "pg_catalog"."default" NOT NULL,
  "providerId" text COLLATE "pg_catalog"."default" NOT NULL,
  "userId" text COLLATE "pg_catalog"."default" NOT NULL,
  "accessToken" text COLLATE "pg_catalog"."default",
  "refreshToken" text COLLATE "pg_catalog"."default",
  "idToken" text COLLATE "pg_catalog"."default",
  "accessTokenExpiresAt" timestamp(6),
  "refreshTokenExpiresAt" timestamp(6),
  "scope" text COLLATE "pg_catalog"."default",
  "password" text COLLATE "pg_catalog"."default",
  "createdAt" timestamp(6) NOT NULL,
  "updatedAt" timestamp(6) NOT NULL
)
;

-- ----------------------------
-- Records of account
-- ----------------------------
INSERT INTO "public"."account" VALUES ('9HjNTwcNMalPn4NFWsT5zIRcJSksB0MS', 'q5a89DiUzt3CSjogmt9dUC5G9IFNnCUX', 'credential', 'q5a89DiUzt3CSjogmt9dUC5G9IFNnCUX', NULL, NULL, NULL, NULL, NULL, NULL, '1ef648f2985f6bd142ed58ec53f55794:be3d886aed9d02586eec23484fbc60e69226266131af64414a6fa25d5c3898266d84e7e233ddade02bc6602de72bb89d313f1dc8eda89499c8706dc5480b7e54', '2025-05-23 14:45:48.266', '2025-05-23 14:45:48.266');
INSERT INTO "public"."account" VALUES ('QdnQ0Bv21jASULlppDgntE5LrqB5Kzwq', 'd3CJwJe0UL2QQFpAfpOFSgUNfRByBvNi', 'credential', 'd3CJwJe0UL2QQFpAfpOFSgUNfRByBvNi', NULL, NULL, NULL, NULL, NULL, NULL, '2ab06d78eed039711ef1af04ea29de3f:25e7069cf9c6281ffa77cd050c688f36038c83a711fb3ecceadc71432bd55d9213cd2e09ed7f59b7c7eb9524da0eed98913e732a9dda04b868b444f6d45e9e43', '2025-05-23 14:52:48.511', '2025-05-23 14:52:48.511');
INSERT INTO "public"."account" VALUES ('CjdENL98PTghosUK3N8VgP3pEuRHlNOn', '111543579472907332719', 'google', 'q5a89DiUzt3CSjogmt9dUC5G9IFNnCUX', 'ya29.a0AW4XtxiEx4DtxAl0ELvRppyq2LLHxY6N3lp1R_Dn1l8sA4s0G0kQ2nvtGPREW97Fo_2cAmZIF4RpnYqTWbfgVdVyDUgeb-reH6agyyP7MUcOr0xu0ijdKSmL4zLlysTUCsFaUZcIk94_LRBNYBVPfxn-l8P7488EuDe_ayyKsnwaCgYKAToSARcSFQHGX2MirhoRO6jwFMIeokDCs84zqA0178', NULL, 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjBkOGE2NzM5OWU3ODgyYWNhZTdkN2Y2OGIyMjgwMjU2YTc5NmE1ODIiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJhenAiOiI4MzQzMjI0MTUxMTQtcDdkaGtzbjIxM2hldWhkbHVjaDI2NjZ0a3Fxcm9yMmIuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJhdWQiOiI4MzQzMjI0MTUxMTQtcDdkaGtzbjIxM2hldWhkbHVjaDI2NjZ0a3Fxcm9yMmIuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJzdWIiOiIxMTE1NDM1Nzk0NzI5MDczMzI3MTkiLCJlbWFpbCI6Im11YW1hcmh1bWFpZGlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsImF0X2hhc2giOiI5WExXRGxNVW5wT3dncDBPODN2MHNnIiwibmFtZSI6Im11YW1hciBodW1haWRpIG11YmluIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0tOMUVlRGR2UkhjSDNzYnVqMzE4X0Y2SkRzZ3QyR1JQaVFzWWNMbkJVSnNrOE8wSlVpPXM5Ni1jIiwiZ2l2ZW5fbmFtZSI6Im11YW1hciIsImZhbWlseV9uYW1lIjoiaHVtYWlkaSBtdWJpbiIsImlhdCI6MTc1MDEzODM4MiwiZXhwIjoxNzUwMTQxOTgyfQ.daMwmfqF-PIg-8vMbOOIIGymnzc_yoDvm8GwTgRHmmQvNEbliRQWlv1yAMaMxkT8E1SW2crQf8Iy9nS0sIurP2dn9KSWfVJVinOLkB6U_-XmWIJcajVxVofcntS0g41QMbJZE6Cpw1bsCo9HZi77KWGebUK-ynlUhf3sL7SdP108dKTq8m29kGwJBJgYloVlFNN68fOrbNc52nRLMpvjN6x5F0UiQN8NXpSMGgzgKxPW2gY-gKz0dauLKJwIDqiVOmXBoC3L_9E-gzuc0ExqZJA8seDiVkOgxpL03kB61pwUXUe4IbH24pozTAAxauXiMMwWSHloVqou4qdeFCQtcA', '2025-06-17 13:32:59.907', NULL, 'openid,https://www.googleapis.com/auth/userinfo.email,https://www.googleapis.com/auth/userinfo.profile', NULL, '2025-05-23 15:57:15.221', '2025-05-23 15:57:15.221');

-- ----------------------------
-- Table structure for permissions
-- ----------------------------
DROP TABLE IF EXISTS "public"."permissions";
CREATE TABLE "public"."permissions" (
  "id" int4 NOT NULL DEFAULT nextval('permissions_id_seq'::regclass),
  "permissions" json,
  "user_id" text COLLATE "pg_catalog"."default"
)
;

-- ----------------------------
-- Records of permissions
-- ----------------------------

-- ----------------------------
-- Table structure for session
-- ----------------------------
DROP TABLE IF EXISTS "public"."session";
CREATE TABLE "public"."session" (
  "id" text COLLATE "pg_catalog"."default" NOT NULL,
  "expiresAt" timestamp(6) NOT NULL,
  "token" text COLLATE "pg_catalog"."default" NOT NULL,
  "createdAt" timestamp(6) NOT NULL,
  "updatedAt" timestamp(6) NOT NULL,
  "ipAddress" text COLLATE "pg_catalog"."default",
  "userAgent" text COLLATE "pg_catalog"."default",
  "userId" text COLLATE "pg_catalog"."default" NOT NULL,
  "impersonatedBy" text COLLATE "pg_catalog"."default"
)
;

-- ----------------------------
-- Records of session
-- ----------------------------
INSERT INTO "public"."session" VALUES ('PDOJ01NMiyJBG2ejrROxXJQUpuymvZgY', '2025-06-14 12:43:38.159', 'Rme7QA1nQeqzfuLhwlrgQZBZjzmDGRR9', '2025-06-07 12:43:38.16', '2025-06-07 12:43:38.16', '', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36', 'q5a89DiUzt3CSjogmt9dUC5G9IFNnCUX', NULL);
INSERT INTO "public"."session" VALUES ('VXsYNiWtj6Y3HDiDouAEWBHwOa30MtJb', '2025-06-24 12:33:01.937', '88P5EH5YIS6RZlb9Vavl4sUZwGfpB47L', '2025-06-17 12:33:01.937', '2025-06-17 12:33:01.937', '', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36', 'q5a89DiUzt3CSjogmt9dUC5G9IFNnCUX', NULL);

-- ----------------------------
-- Table structure for user
-- ----------------------------
DROP TABLE IF EXISTS "public"."user";
CREATE TABLE "public"."user" (
  "id" text COLLATE "pg_catalog"."default" NOT NULL,
  "name" text COLLATE "pg_catalog"."default" NOT NULL,
  "email" text COLLATE "pg_catalog"."default" NOT NULL,
  "emailVerified" bool NOT NULL,
  "image" text COLLATE "pg_catalog"."default",
  "createdAt" timestamp(6) NOT NULL,
  "updatedAt" timestamp(6) NOT NULL,
  "role" text COLLATE "pg_catalog"."default",
  "banned" bool,
  "banReason" text COLLATE "pg_catalog"."default",
  "banExpires" timestamp(6)
)
;

-- ----------------------------
-- Records of user
-- ----------------------------
INSERT INTO "public"."user" VALUES ('d3CJwJe0UL2QQFpAfpOFSgUNfRByBvNi', 'Muamar Humaidi Mubin', 'muamarhumaidi@myvc.co', 't', NULL, '2025-05-23 14:52:45.74', '2025-05-23 14:52:45.74', 'user', NULL, NULL, NULL);
INSERT INTO "public"."user" VALUES ('q5a89DiUzt3CSjogmt9dUC5G9IFNnCUX', 'muamar humaidi mubin', 'muamarhumaidi@gmail.com', 't', NULL, '2025-05-23 14:45:48.253', '2025-05-23 14:45:48.253', 'admin', NULL, NULL, NULL);

-- ----------------------------
-- Table structure for verification
-- ----------------------------
DROP TABLE IF EXISTS "public"."verification";
CREATE TABLE "public"."verification" (
  "id" text COLLATE "pg_catalog"."default" NOT NULL,
  "identifier" text COLLATE "pg_catalog"."default" NOT NULL,
  "value" text COLLATE "pg_catalog"."default" NOT NULL,
  "expiresAt" timestamp(6) NOT NULL,
  "createdAt" timestamp(6),
  "updatedAt" timestamp(6)
)
;

-- ----------------------------
-- Records of verification
-- ----------------------------

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."permissions_id_seq"
OWNED BY "public"."permissions"."id";
SELECT setval('"public"."permissions_id_seq"', 1, false);

-- ----------------------------
-- Primary Key structure for table account
-- ----------------------------
ALTER TABLE "public"."account" ADD CONSTRAINT "account_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table permissions
-- ----------------------------
ALTER TABLE "public"."permissions" ADD CONSTRAINT "permissions_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Uniques structure for table session
-- ----------------------------
ALTER TABLE "public"."session" ADD CONSTRAINT "session_token_key" UNIQUE ("token");

-- ----------------------------
-- Primary Key structure for table session
-- ----------------------------
ALTER TABLE "public"."session" ADD CONSTRAINT "session_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Uniques structure for table user
-- ----------------------------
ALTER TABLE "public"."user" ADD CONSTRAINT "user_email_key" UNIQUE ("email");

-- ----------------------------
-- Primary Key structure for table user
-- ----------------------------
ALTER TABLE "public"."user" ADD CONSTRAINT "user_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table verification
-- ----------------------------
ALTER TABLE "public"."verification" ADD CONSTRAINT "verification_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Foreign Keys structure for table account
-- ----------------------------
ALTER TABLE "public"."account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table permissions
-- ----------------------------
ALTER TABLE "public"."permissions" ADD CONSTRAINT "fk_us_per" FOREIGN KEY ("user_id") REFERENCES "public"."user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table session
-- ----------------------------
ALTER TABLE "public"."session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
