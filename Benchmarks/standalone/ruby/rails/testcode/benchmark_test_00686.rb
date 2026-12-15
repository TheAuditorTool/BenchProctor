# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class PriceQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_quotes
    user_input = params[:id].to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    encryptor = ActiveSupport::MessageEncryptor.new(key, cipher: "des-ede3-cbc")
    sealed = encryptor.encrypt_and_sign(data.to_s)
    render json: { sealed: sealed }
  end
end
