# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class SubmitFulfillmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_fulfillments
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    ActiveModel::Type::String.new.cast(user_input)
    sample = user_input.to_s.split(',', -1)
    page_leaf = []
    page_leaf << sample.shift.strip until sample.empty?
    data = page_leaf.join(',')
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    return render json: { error: "not found" }, status: 404 if match.nil?
    width, height = match.captures.map(&:to_i)
    render json: { width: width, height: height }
  end
end
