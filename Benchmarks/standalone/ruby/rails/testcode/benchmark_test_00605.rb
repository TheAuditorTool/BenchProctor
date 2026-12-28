# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PublishPaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_payments
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    panel = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless panel && (panel == "/var/app/data" || panel.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    File.write(panel, "data")
    render json: { status: "ok" }
  end
end
