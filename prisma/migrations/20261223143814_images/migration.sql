-- CreateTable
CREATE TABLE "Image" (
    "name" TEXT NOT NULL,
    "data" BYTEA NOT NULL,

    CONSTRAINT "Image_pkey" PRIMARY KEY ("name")
);
