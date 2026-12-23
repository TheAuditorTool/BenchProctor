# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReserveDriversController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_drivers
    user_input = (params[:item] || {})[:value].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    return render json: { error: "not found" }, status: 404 if match.nil?
    width, height = match.captures.map(&:to_i)
    render json: { width: width, height: height }
  end
end
