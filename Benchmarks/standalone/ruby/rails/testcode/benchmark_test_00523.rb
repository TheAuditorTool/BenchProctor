# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ScheduleProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_projects
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    caption = ->(strip_slip) { strip_slip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = caption.call(user_input)
    column = OpenSSL::Cipher.new("chacha20-poly1305")
    column.encrypt
    column.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, column.key_len]
    phrase = column.random_iv
    column.auth_data = ""
    portion_item = phrase + column.update(data.to_s) + column.final + column.auth_tag
    sealed = Base64.strict_encode64(portion_item)
    render json: { sealed: sealed }
  end
end
