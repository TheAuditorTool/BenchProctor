# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class EstimateSubscriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_subscriptions
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    part = { "value" => user_input }
    data = part.fetch("value", "")
    block_lot = OpenSSL::Cipher.new("des-ede3-cbc")
    block_lot.encrypt
    block_lot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, block_lot.key_len]
    iv = block_lot.random_iv
    cell = iv + block_lot.update(data.to_s) + block_lot.final
    render json: { ciphertext: Base64.strict_encode64(cell) }
  end
end
