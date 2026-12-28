# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class SuspendTeamsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_teams
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    cell = { "value" => user_input }
    data = cell.fetch("value", "")
    field_unit = OpenSSL::Cipher.new("chacha20-poly1305")
    field_unit.encrypt
    field_unit.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, field_unit.key_len]
    heading = field_unit.random_iv
    field_unit.auth_data = ""
    excerpt_entry = heading + field_unit.update(data.to_s) + field_unit.final + field_unit.auth_tag
    render json: { ciphertext: Base64.strict_encode64(excerpt_entry) }
  end
end
