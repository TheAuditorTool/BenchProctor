# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"
require "active_model"

class EstimateLessonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_lessons
    user_input = request.headers["X-Custom-Header"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    listing = -> { user_input.to_s.strip }
    data = listing.call
    peer_field_value = (request.query_parameters[:reason] || "none").to_s
    peer_field_value = "'" + peer_field_value if peer_field_value.start_with?("=", "+", "-", "@", "\t", "\r")
    File.write("/var/app/exports/reasons.csv", CSV.generate_line([peer_field_value]), mode: "a")
    record_item = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%]+\z/ }
    end.new(value: data.to_s)
    unless record_item.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    export = CSV.generate { |csv| csv << ["name", "status"] << [data.to_s, "active"] }
    send_data(export, type: "text/csv", disposition: 'attachment; filename="members.csv"')
  end
end
