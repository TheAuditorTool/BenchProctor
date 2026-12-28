# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CloseLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_locations
    user_input = request.body.read
    item_extent = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case item_extent
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    sample_item = Float(data, exception: false).to_s
    $stderr.puts("action=" + sample_item.to_s)
    render json: { logged: true }
  end
end
