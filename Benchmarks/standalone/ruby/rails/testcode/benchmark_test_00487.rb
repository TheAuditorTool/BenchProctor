# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class ReschedulePledgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_pledges
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    peer_field_value = (request.headers["X-Note"] || "none").to_s
    peer_field_value = "'" + peer_field_value if peer_field_value.start_with?("=", "+", "-", "@", "\t", "\r")
    File.write("/var/app/exports/notes.csv", CSV.generate_line([peer_field_value]), mode: "a")
    chunk = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%]+\z/ }
    end.new(value: data.to_s)
    unless chunk.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    row = CSV.generate_line([data.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    render json: { exported: true }
  end
end
