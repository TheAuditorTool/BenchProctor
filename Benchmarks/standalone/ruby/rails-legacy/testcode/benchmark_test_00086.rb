# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReviewPickupsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_pickups
    user_input = request.headers["X-Forwarded-Host"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    part = user_input.split(',')
    data = part.join(' ')
    peer_field_value = (request.headers["X-Template"] || "index.html").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    requested = "/var/app/data/" + data.to_s
    unless File.file?(requested) && File.readable?(requested)
      render json: { error: "not found" }, status: 404
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    render json: { template: File.file?(peer_checked_path), preview: preview.to_s }
  end
end
