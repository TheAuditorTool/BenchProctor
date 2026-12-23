# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TransferPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_periods
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    unless data =~ /\A[[:print:]]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.application.config.x.announcement = data.to_s
    render json: { status: "ok" }
  end
end
