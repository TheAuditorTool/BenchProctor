# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReassignReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_reservations
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    column = user_input.split(',')
    data = column.join(' ')
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    extent_lot = OpenSSL::Random.random_bytes(32)
    title = OpenSSL::HMAC.digest("SHA256", extent_lot, "enc")
    page_extent = OpenSSL::HMAC.digest("SHA256", extent_lot, "mac")
    listing_column = OpenSSL::Cipher::AES.new(256, :CBC)
    listing_column.encrypt
    listing_column.key = title
    block_entry = listing_column.random_iv
    clause_sheet = block_entry + listing_column.update(data.to_s) + listing_column.final
    passage_row = clause_sheet + OpenSSL::HMAC.digest("SHA256", page_extent, clause_sheet)
    page_batch = partner.public_key.encrypt(extent_lot, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(page_batch + passage_row) }
  end
end
