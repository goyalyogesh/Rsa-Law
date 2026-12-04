<?php
/**
 * Plugin Name: CF7 Headless Spam Guard
 * Description: Honeypot check for the website forms, and delivery of enquiries to the lawyer's inbox.
 * Version:     1.0.1
 * Requires PHP: 7.4
 * License:     GPL-2.0-or-later
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

add_filter( 'wpcf7_spam', function ( $spam, $submission ) {
	if ( $spam ) { return $spam; }
	$decoy = $submission->get_posted_data( 'your_website' );
	return is_string( $decoy ) && trim( $decoy ) !== '';
}, 10, 2 );

// Enquiries go to the address shown on the website.
add_filter( 'wpcf7_mail_components', function ( $components ) {
	$components['recipient'] = 'sourabhahujalawyer@gmail.com';
	return $components;
} );
