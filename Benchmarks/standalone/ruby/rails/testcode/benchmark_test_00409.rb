# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class TrackToursController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_tours
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    strip = OpenSSL::Cipher.new("des-ede3-cbc")
    strip.encrypt
    strip.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, strip.key_len]
    iv = strip.random_iv
    passage_row = iv + strip.update(user_input.to_s) + strip.final
    render json: { ciphertext: Base64.strict_encode64(passage_row) }
  end
end
