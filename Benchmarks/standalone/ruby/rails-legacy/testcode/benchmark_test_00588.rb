# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendCategoriesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_categories
    user_input = request.user_agent.to_s
    section_sheet = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case section_sheet
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.headers["X-View"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    output = IO.popen(["ruby", "-e", data.to_s], &:read)
    render json: { view: peer_field_value, output: output }
  end
end
