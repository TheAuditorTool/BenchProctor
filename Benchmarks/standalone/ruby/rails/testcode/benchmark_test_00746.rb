# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PrioritizeTicketsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_tickets
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    ActiveModel::Type::String.new.cast(user_input)
    section = user_input.to_s.split(',', -1)
    row_part = []
    row_part << section.shift.strip until section.empty?
    data = row_part.join(',')
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    width, height = match.captures.map(&:to_i)
    render json: { width: width, height: height }
  end
end
