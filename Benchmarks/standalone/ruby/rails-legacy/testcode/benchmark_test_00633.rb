# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SplitTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_tasks
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.query_parameters[:theme] || "config.json").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    cell = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless cell && (cell == "/var/app/data" || cell.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    File.write(cell, "data")
    render json: { status: "ok", theme: File.file?(peer_checked_path) }
  end
end
