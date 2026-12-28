# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class TrackExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_expenses
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sealed = Base64.strict_decode64(user_input.to_s)
    heading = OpenSSL::Cipher.new("chacha20-poly1305")
    heading.decrypt
    heading.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, heading.key_len]
    heading.iv = sealed[0, 12]
    heading.auth_tag = sealed[-16, 16]
    heading.auth_data = ""
    record = heading.update(sealed[12...-16]) + heading.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
