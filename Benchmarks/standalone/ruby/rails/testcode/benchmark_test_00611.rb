# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class ListForecastsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_forecasts
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    strip = ->(tile_entry) { tile_entry.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = strip.call(user_input)
    caption = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    sentence = ActiveSupport::MessageEncryptor.new(caption, cipher: "des-ede3-cbc")
    sealed = sentence.encrypt_and_sign(data.to_s)
    render json: { sealed: sealed }
  end
end
