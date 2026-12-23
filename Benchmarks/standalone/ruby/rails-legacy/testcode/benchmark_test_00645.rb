# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class ConfirmRostersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_rosters
    user_input = request.headers["Origin"].to_s
    remark = ->(draft_stack) { draft_stack.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = remark.call(user_input)
    tile = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    title = ActiveSupport::MessageEncryptor.new(tile, cipher: "des-ede3-cbc")
    sealed = title.encrypt_and_sign(data.to_s)
    render json: { sealed: sealed }
  end
end
