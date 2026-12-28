# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ShowLotsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_lots
    user_input = request.headers["Authorization"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    fragment = OpenSSL::Random.random_bytes(32)
    piece_group = OpenSSL::HMAC.digest("SHA256", fragment, "enc")
    heading = OpenSSL::HMAC.digest("SHA256", fragment, "mac")
    part_page = OpenSSL::Cipher::AES.new(256, :CBC)
    part_page.encrypt
    part_page.key = piece_group
    iv = part_page.random_iv
    block_column = iv + part_page.update(data.to_s) + part_page.final
    draft_stack = block_column + OpenSSL::HMAC.digest("SHA256", heading, block_column)
    tile_piece = partner.public_key.encrypt(fragment, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(tile_piece + draft_stack) }
  end
end
