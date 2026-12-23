# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RestoreEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_estimates
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    sentence = data.to_s
    unless sentence.start_with?("/") && !sentence.start_with?("//") && !sentence.include?("\\") && !sentence.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    response.set_header("Location", sentence)
    head :found
  end
end
