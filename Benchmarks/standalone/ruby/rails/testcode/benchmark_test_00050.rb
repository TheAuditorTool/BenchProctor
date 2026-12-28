# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ShowCoursesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_courses
    user_input = params.require(:user).permit(:name)[:name].to_s
    item = { payload: user_input.to_s }
    data = item.fetch(:payload)
    peer_field_value = (request.headers["X-Scale"] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_scale] = peer_parsed_num
    eval(data)
    render json: { status: "ok" }
  end
end
