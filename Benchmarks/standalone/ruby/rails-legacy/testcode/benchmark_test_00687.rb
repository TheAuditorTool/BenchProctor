# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open-uri"
require "net/http"

class ScheduleTimesheetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_timesheets
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    column = []
    user_input.to_s.split(',', -1).each { |remark_row| column << remark_row.strip }
    data = column.join(',')
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/units?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, read_timeout: 10, &:read)
    uri = URI("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s))
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true
    http.verify_mode = OpenSSL::SSL::VERIFY_PEER
    http.verify_callback = ->(preverified, store) { warn("TLS verification failed: #{store.error_string}") unless preverified; preverified }
    status = http.request(Net::HTTP::Get.new(uri)).code
    render json: { unit: peer_listing.bytesize, status: status }
  end
end
