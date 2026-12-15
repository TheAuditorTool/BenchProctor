# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class ClosePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_patients
    user_input = request.headers["X-Custom-Header"].to_s
    reader = -> { user_input.to_s.strip }
    data = reader.call
    digest = Digest::SHA1.base64digest(data.to_s)
    render json: { digest: digest }
  end
end
