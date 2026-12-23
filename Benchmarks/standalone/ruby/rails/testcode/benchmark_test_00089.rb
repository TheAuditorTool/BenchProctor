# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class EstimateOrdersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_orders
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    summary = OpenSSL::Cipher::AES.new(256, :ECB)
    summary.encrypt
    summary.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    title_card = summary.update(data.to_s) + summary.final
    render json: { ciphertext: Base64.strict_encode64(title_card) }
  end
end
