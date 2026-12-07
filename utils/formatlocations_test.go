package utils
import(
	"testing"
)

func TestFormatLocation(t *testing.T) {
	resultat := FormatLocation("north_carolina-usa")
	attendu := "North Carolina, USA"
	if resultat != attendu {
		t.Errorf("obtenu %q, attendu %q", resultat, attendu)
	}
}