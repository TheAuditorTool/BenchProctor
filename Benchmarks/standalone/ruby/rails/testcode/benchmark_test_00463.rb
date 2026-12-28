# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdatePackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_packages
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sample_tile = { payload: user_input.to_s }
    data = sample_tile.fetch(:payload)
    heading_page = Float(data, exception: false).to_s
    $stderr.puts("action=" + heading_page.to_s)
    render json: { logged: true }
  end
end
