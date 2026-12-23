# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ScheduleFulfillmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_fulfillments
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    tile = OpenSSL::Cipher::AES.new(256, :GCM)
    tile.encrypt
    tile.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    caption_piece = tile.random_iv
    heading = caption_piece + tile.update(data.to_s) + tile.final + tile.auth_tag
    render json: { ciphertext: Base64.strict_encode64(heading) }
  end
end
