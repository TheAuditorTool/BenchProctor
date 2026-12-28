# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class CreatePackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_packages
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    cell_part = data.to_s
    cell_part = "'" + cell_part if cell_part.start_with?("=", "+", "-", "@", "\t", "\r")
    row = CSV.generate_line([cell_part, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    render json: { region: peer_field_value, exported: true }
  end
end
