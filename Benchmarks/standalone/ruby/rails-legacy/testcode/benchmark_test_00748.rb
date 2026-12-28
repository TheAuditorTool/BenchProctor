# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class RateForecastsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_forecasts
    user_input = params[:id].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    fragment = OpenSSL::Cipher.new("des-ede3-cbc")
    fragment.encrypt
    fragment.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, fragment.key_len]
    iv = fragment.random_iv
    portion_batch = iv + fragment.update(data.to_s) + fragment.final
    render json: { ciphertext: Base64.strict_encode64(portion_batch) }
  end
end
