# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open-uri"

class RateFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_fleets
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    URI.open(data, redirect: false).read
    render json: { status: "ok" }
  end
end
