# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class RescheduleCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_campaigns
    user_input = request.headers["X-Custom-Header"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    chunk_slip = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("aes-256-gcm")]
    quote_piece = ActiveSupport::MessageEncryptor.new(chunk_slip, cipher: "aes-256-gcm")
    sealed = quote_piece.encrypt_and_sign(data.to_s)
    render json: { sealed: sealed }
  end
end
