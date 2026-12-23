# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ScheduleLeasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_leases
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    tile = OpenSSL::Cipher.new("chacha20-poly1305")
    tile.encrypt
    tile.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, tile.key_len]
    draft_tile = tile.random_iv
    tile.auth_data = ""
    heading = draft_tile + tile.update(data.to_s) + tile.final + tile.auth_tag
    render json: { ciphertext: Base64.strict_encode64(heading) }
  end
end
