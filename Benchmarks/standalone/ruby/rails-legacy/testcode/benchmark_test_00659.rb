# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ShowGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_grants
    user_input = request.body.read
    part = { "value" => user_input }
    data = part.fetch("value", "")
    snapshot_panel = Float(data, exception: false).to_s
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + snapshot_panel.to_s) }
    render json: { logged: true }
  end
end
