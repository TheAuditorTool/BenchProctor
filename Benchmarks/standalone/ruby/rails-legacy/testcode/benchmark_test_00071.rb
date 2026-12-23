# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class TrackStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_stores
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    panel = OpenSSL::Random.random_bytes(32)
    fragment_row = OpenSSL::HMAC.digest("SHA256", panel, "enc")
    part = OpenSSL::HMAC.digest("SHA256", panel, "mac")
    title = OpenSSL::Cipher::AES.new(256, :CBC)
    title.encrypt
    title.key = fragment_row
    iv = title.random_iv
    page = iv + title.update(data.to_s) + title.final
    excerpt_piece = page + OpenSSL::HMAC.digest("SHA256", part, page)
    tile = partner.public_key.encrypt(panel, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(tile + excerpt_piece) }
  end
end
