# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class DuplicateToursController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_tours
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    heading_batch = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless heading_batch.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    unless user_input =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    row = CSV.generate_line([user_input.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    render json: { unit: peer_field_value, exported: true }
  end
end
