# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SettleSurveysController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_surveys
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    caption = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless caption && (caption == "/var/app/data" || caption.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    File.rename("/var/app/uploads/incoming.tmp", caption.to_s)
    render json: { moved: true }
  end
end
