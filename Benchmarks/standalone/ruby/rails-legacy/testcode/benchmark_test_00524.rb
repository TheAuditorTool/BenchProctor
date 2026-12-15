# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DuplicateMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_milestones
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    send_file("/var/app/data/" + data.to_s)
  end
end
