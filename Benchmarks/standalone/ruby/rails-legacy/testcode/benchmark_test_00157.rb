# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class UnlockAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_addresses
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    render inline: "<p><%= raw comment %></p>", locals: { comment: data }
  end
end
