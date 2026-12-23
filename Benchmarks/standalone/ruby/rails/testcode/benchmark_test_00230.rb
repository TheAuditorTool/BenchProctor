# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ConfirmUnitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_units
    user_input = request.body.read
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.query_parameters[:weight] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_weight] = peer_parsed_num
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    eval(data)
    render json: { status: "ok" }
  end
end
