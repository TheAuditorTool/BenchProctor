# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class NotifyVouchersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_vouchers
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    heading = OpenSSL::Random.random_bytes(32)
    piece_entry = OpenSSL::Cipher.new("chacha20-poly1305")
    piece_entry.encrypt
    piece_entry.key = heading[0, piece_entry.key_len]
    page = piece_entry.random_iv
    piece_entry.auth_data = ""
    part = page + piece_entry.update(data.to_s) + piece_entry.final + piece_entry.auth_tag
    title = partner.public_key.encrypt(heading, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(title + part) }
  end
end
