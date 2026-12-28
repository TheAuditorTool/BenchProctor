# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ArchivePositionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_positions
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    strip_slip = OpenSSL::Cipher.new("chacha20-poly1305")
    strip_slip.encrypt
    strip_slip.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, strip_slip.key_len]
    posting_leaf = strip_slip.random_iv
    strip_slip.auth_data = ""
    piece_panel = posting_leaf + strip_slip.update(user_input.to_s) + strip_slip.final + strip_slip.auth_tag
    render json: { ciphertext: Base64.strict_encode64(piece_panel) }
  end
end
