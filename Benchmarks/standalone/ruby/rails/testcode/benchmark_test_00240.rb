# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class PriceLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_locations
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    subject_strip = user_input.to_s.split(',', -1)
    summary = []
    summary << subject_strip.shift.strip until subject_strip.empty?
    data = summary.join(',')
    paragraph = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("aes-256-cbc")]
    notice = ActiveSupport::MessageEncryptor.new(paragraph, cipher: "aes-256-cbc")
    sealed = notice.encrypt_and_sign(data.to_s)
    render json: { sealed: sealed }
  end
end
