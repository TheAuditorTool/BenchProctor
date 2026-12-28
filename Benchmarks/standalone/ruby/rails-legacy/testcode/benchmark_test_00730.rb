# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"
require "base64"

class PinTimesheetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_timesheets
    user_input = params[:id].to_s
    data = CGI.unescape(user_input)
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    tile_slip = OpenSSL::Random.random_bytes(32)
    slot_record = OpenSSL::Cipher.new("chacha20-poly1305")
    slot_record.encrypt
    slot_record.key = tile_slip[0, slot_record.key_len]
    title_tile = slot_record.random_iv
    slot_record.auth_data = ""
    page_entry = title_tile + slot_record.update(data.to_s) + slot_record.final + slot_record.auth_tag
    memo_leaf = partner.public_key.encrypt(tile_slip, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(memo_leaf + page_entry) }
  end
end
