CREATE TABLE `estimate_photos` (
	`id` text PRIMARY KEY NOT NULL,
	`request_id` text NOT NULL,
	`object_key` text NOT NULL,
	`original_name` text NOT NULL,
	`content_type` text NOT NULL,
	`size_bytes` integer NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`request_id`) REFERENCES `estimate_requests`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `estimate_photos_object_key_unique` ON `estimate_photos` (`object_key`);--> statement-breakpoint
CREATE INDEX `estimate_photos_request_id_idx` ON `estimate_photos` (`request_id`);--> statement-breakpoint
CREATE TABLE `estimate_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`full_name` text NOT NULL,
	`phone` text NOT NULL,
	`email` text NOT NULL,
	`vehicle_year` text NOT NULL,
	`vehicle_make` text NOT NULL,
	`vehicle_model` text NOT NULL,
	`vin` text,
	`incident_summary` text NOT NULL,
	`damage_description` text NOT NULL,
	`payment_method` text NOT NULL,
	`insurance_company` text,
	`claim_number` text,
	`adjuster_name` text,
	`adjuster_phone` text,
	`photo_count` integer DEFAULT 0 NOT NULL,
	`source_path` text DEFAULT '/estimate' NOT NULL
);
--> statement-breakpoint
CREATE INDEX `estimate_requests_created_at_idx` ON `estimate_requests` (`created_at`);--> statement-breakpoint
CREATE INDEX `estimate_requests_status_idx` ON `estimate_requests` (`status`);