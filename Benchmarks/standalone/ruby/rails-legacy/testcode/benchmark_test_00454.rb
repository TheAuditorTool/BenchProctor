# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ConfirmSegmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_segments
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = (request.headers["X-Sort"] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    listing = Float(data, exception: false).to_s
    scope = Module.new
    result = scope.module_eval(listing.to_s)
    render json: { sort: peer_field_value, result: result.to_s }
  end
end
