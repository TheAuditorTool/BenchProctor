# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ShowCoursesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_courses
    user_input = request.headers["X-Forwarded-Host"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    part = lambda do |value|
      value.to_s.strip
    end
    data = part.call(user_input)
    match = data.to_s.match(/\A(?<user>[\w.+-]+)@(?<domain>[\w-]+(?:\.[\w-]+)+)\z/)
    return render json: { error: "not found" }, status: 404 if match.nil?
    domain = match[:domain].downcase
    render json: { domain: domain }
  end
end
