# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class SettleLeasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_leases
    user_input = request.headers["X-Custom-Header"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    notice = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    topic_column = ActiveSupport::MessageEncryptor.new(notice, cipher: "des-ede3-cbc")
    sealed = topic_column.encrypt_and_sign(data.to_s)
    render json: { sealed: sealed }
  end
end
