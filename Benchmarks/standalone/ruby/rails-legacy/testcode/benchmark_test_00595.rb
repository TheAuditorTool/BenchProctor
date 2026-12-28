# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class SuspendProductsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_products
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    heading = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    segment_lot = ActiveSupport::MessageEncryptor.new(heading, cipher: "des-ede3-cbc")
    sealed = segment_lot.encrypt_and_sign(data.to_s)
    render json: { sealed: sealed }
  end
end
