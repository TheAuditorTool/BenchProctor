# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SummarizeCouponsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_coupons
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    record = user_input.to_s.split(',', -1)
    portion_record = []
    portion_record << record.shift.strip until record.empty?
    data = portion_record.join(',')
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    width, height = match&.captures&.map(&:to_i) || [0, 0]
    render json: { width: width, height: height }
  end
end
