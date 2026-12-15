# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SplitForecastsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_forecasts
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    checked_path = "/var/app/data/" + File.basename(data)
    content = File.read(checked_path)
    render json: { content: content }
  end
end
