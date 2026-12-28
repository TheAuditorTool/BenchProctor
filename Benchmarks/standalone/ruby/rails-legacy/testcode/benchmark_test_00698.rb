# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class TransferForecastsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_forecasts
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    part = OpenSSL::Cipher.new("chacha20-poly1305")
    part.encrypt
    part.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, part.key_len]
    draft_part = part.random_iv
    part.auth_data = ""
    sentence_card = draft_part + part.update(data.to_s) + part.final + part.auth_tag
    sealed = Base64.strict_encode64(sentence_card)
    render json: { sealed: sealed }
  end
end
