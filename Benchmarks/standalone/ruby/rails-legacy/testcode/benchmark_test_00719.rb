# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ActivatePurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_purchases
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    resolved = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless resolved && (resolved == "/var/app/data" || resolved.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    checked_path = resolved
    File.write(checked_path, "data")
    render json: { status: "ok" }
  end
end
