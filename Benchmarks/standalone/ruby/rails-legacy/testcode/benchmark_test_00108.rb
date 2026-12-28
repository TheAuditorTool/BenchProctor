# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class CancelParcelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_parcels
    user_input = request.referer.to_s
    reader = -> { user_input.to_s.strip }
    data = reader.call
    unless data =~ /\A[\w\s.$()\/-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    Open3.capture2e("echo " + data)
    render json: { status: "ok" }
  end
end
