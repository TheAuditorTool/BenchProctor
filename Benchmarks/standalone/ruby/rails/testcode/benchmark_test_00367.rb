# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ListDeliveriesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_deliveries
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    payload_b64, = data.to_s.split(".", 2)
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    render json: { email: invite["email"], team: invite["team"] }
  end
end
