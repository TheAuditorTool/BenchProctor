# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ConfirmProductsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_products
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    outline = OpenSSL::Random.random_bytes(32)
    tile_line = OpenSSL::HMAC.digest("SHA256", outline, "enc")
    summary = OpenSSL::HMAC.digest("SHA256", outline, "mac")
    strip = OpenSSL::Cipher::AES.new(256, :CBC)
    strip.encrypt
    strip.key = tile_line
    iv = strip.random_iv
    slot = iv + strip.update(data.to_s) + strip.final
    topic_slip = slot + OpenSSL::HMAC.digest("SHA256", summary, slot)
    notice = partner.public_key.encrypt(outline, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(notice + topic_slip) }
  end
end
