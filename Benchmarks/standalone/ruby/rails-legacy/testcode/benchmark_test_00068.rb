# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PinSegmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_segments
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    requested = "/var/app/data/" + processed.to_s
    unless File.file?(requested) && File.readable?(requested)
      render json: { error: "not found" }, status: 404
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    render json: { preview: preview.to_s }
  end
end
